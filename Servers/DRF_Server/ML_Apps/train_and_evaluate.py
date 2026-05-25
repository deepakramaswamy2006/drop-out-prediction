"""
Model Training and Evaluation Script
Shows how the model is trained and calculates accuracy metrics
"""
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
try:
    from imblearn.over_sampling import SMOTE
    HAS_SMOTE = True
except:
    HAS_SMOTE = False

RANDOM_STATE = 42

def train_and_evaluate_model(csv_path='Dataset/merged_students.csv'):
    """
    Train the dropout prediction model and show accuracy metrics
    """
    print("=" * 60)
    print("DROPOUT PREDICTION MODEL - TRAINING & EVALUATION")
    print("=" * 60)
    
    # Load dataset
    print("\n1. Loading dataset...")
    df = pd.read_csv(csv_path)
    print(f"   Dataset shape: {df.shape}")
    
    # Feature engineering (simplified version)
    print("\n2. Preparing features...")
    # Assuming the CSV has these columns - adjust as needed
    features = ['Attendance_Rate', 'Test_Score', 'Fees']
    
    # Create risk scores (rule-based)
    def calculate_risk_score(row):
        score = 0
        if row.get('Attendance_Rate', 0) < 50:
            score += 35
        elif row.get('Attendance_Rate', 0) < 75:
            score += 25
            
        if row.get('Test_Score', 0) < 40:
            score += 35
        elif row.get('Test_Score', 0) < 60:
            score += 20
            
        fees = row.get('Fees', 0)
        if fees <= 0.3:
            score += 5
        elif 0.4 <= fees <= 0.7:
            score += 15
        else:
            score += 30
        return min(score, 100)
    
    df['Risk_Score'] = df.apply(calculate_risk_score, axis=1)
    
    # Create labels using quantiles
    q1, q2 = df['Risk_Score'].quantile([0.33, 0.66])
    df['At_Risk'] = df['Risk_Score'].apply(
        lambda s: 0 if s <= q1 else (1 if s <= q2 else 2)
    )
    
    print(f"   Features: {features}")
    print(f"   Target classes: 0=Low Risk, 1=Medium Risk, 2=High Risk")
    print(f"   Class distribution:\n{df['At_Risk'].value_counts().sort_index()}")
    
    # Prepare X and y
    X = df[features].values
    y = df['At_Risk'].values
    
    # Split data
    print("\n3. Splitting data (80% train, 20% test)...")
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=RANDOM_STATE, stratify=y
    )
    print(f"   Training samples: {len(X_train)}")
    print(f"   Testing samples: {len(X_test)}")
    
    # Scale features
    print("\n4. Scaling features...")
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Apply SMOTE for class balancing (if available)
    if HAS_SMOTE:
        print("\n5. Applying SMOTE for class balancing...")
        smote = SMOTE(random_state=RANDOM_STATE, k_neighbors=5)
        X_train_balanced, y_train_balanced = smote.fit_resample(X_train_scaled, y_train)
        print(f"   Balanced training samples: {len(X_train_balanced)}")
    else:
        print("\n5. Skipping SMOTE (not installed)...")
        X_train_balanced, y_train_balanced = X_train_scaled, y_train
    
    # Train model
    print("\n6. Training Random Forest model...")
    model = RandomForestClassifier(
        n_estimators=200,
        random_state=RANDOM_STATE,
        class_weight='balanced',
        n_jobs=-1
    )
    model.fit(X_train_balanced, y_train_balanced)
    print("   Model trained successfully!")
    
    # Evaluate on training set
    print("\n7. TRAINING SET PERFORMANCE:")
    y_train_pred = model.predict(X_train_scaled)
    train_accuracy = accuracy_score(y_train, y_train_pred)
    print(f"   Accuracy: {train_accuracy:.4f} ({train_accuracy*100:.2f}%)")
    
    # Evaluate on test set
    print("\n8. TEST SET PERFORMANCE:")
    y_test_pred = model.predict(X_test_scaled)
    test_accuracy = accuracy_score(y_test, y_test_pred)
    print(f"   Accuracy: {test_accuracy:.4f} ({test_accuracy*100:.2f}%)")
    
    # Detailed classification report
    print("\n9. DETAILED CLASSIFICATION REPORT:")
    print(classification_report(
        y_test, y_test_pred,
        target_names=['Low Risk', 'Medium Risk', 'High Risk']
    ))
    
    # Confusion matrix
    print("\n10. CONFUSION MATRIX:")
    cm = confusion_matrix(y_test, y_test_pred)
    print("    Predicted ->")
    print("    Actual v   Low    Med    High")
    for i, row in enumerate(cm):
        risk_level = ['Low ', 'Med ', 'High'][i]
        print(f"    {risk_level}      {row[0]:4d}   {row[1]:4d}   {row[2]:4d}")
    
    # Feature importance
    print("\n11. FEATURE IMPORTANCE:")
    for feat, imp in zip(features, model.feature_importances_):
        print(f"    {feat:20s}: {imp:.4f}")
    
    print("\n" + "=" * 60)
    print("SUMMARY:")
    print(f"  Training Accuracy: {train_accuracy*100:.2f}%")
    print(f"  Testing Accuracy:  {test_accuracy*100:.2f}%")
    print("=" * 60)
    
    return model, scaler, test_accuracy

if __name__ == "__main__":
    try:
        model, scaler, accuracy = train_and_evaluate_model()
        print("\n[OK] Model training and evaluation completed successfully!")
    except FileNotFoundError:
        print("\n[X] Error: Dataset file not found!")
        print("   Please ensure 'Dataset/merged_students.csv' exists")
    except Exception as e:
        print(f"\n[X] Error: {str(e)}")

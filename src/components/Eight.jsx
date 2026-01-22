import React from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

const codeString = `
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier, plot_tree
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

def load_data():
    data = load_breast_cancer()
    X = data.data
    y = data.target
    feature_names = data.feature_names
    target_names = data.target_names
    return X, y, feature_names, target_names

def train_decision_tree(X_train, y_train, max_depth=None):
    model = DecisionTreeClassifier(criterion='gini', max_depth=max_depth, random_state=42)
    model.fit(X_train, y_train)
    return model

def classify_new_sample(model, sample):
    prediction = model.predict([sample])
    return prediction[0]

def main():
    X, y, feature_names, target_names = load_data()

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    model = train_decision_tree(X_train, y_train, max_depth=3)

    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    print(f"Decision Tree Model Accuracy: {accuracy:.2f}")
    print("\\nClassification Report:\\n", classification_report(y_test, y_pred, target_names=target_names))

    print("\\nConfusion Matrix:\\n", confusion_matrix(y_test, y_pred))

    plt.figure(figsize=(12, 8))
    plot_tree(model, feature_names=feature_names, class_names=target_names, filled=True, rounded=True)
    plt.title("Decision Tree Visualization")
    plt.show()

    new_sample = X_test[0]
    prediction = classify_new_sample(model, new_sample)
    print("\\nClassifying New Sample: ", new_sample)
    print("Predicted Class: ", target_names[prediction])

if __name__ == "__main__":
    main()
`

function Eight() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-center text-blue-700">Python Code Display</h1>
      <SyntaxHighlighter language="python" style={oneDark} wrapLines={true}>
        {codeString}
      </SyntaxHighlighter>
    </div>
  )
}

export default Eight

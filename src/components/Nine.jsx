import React from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

const codeString = `
import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import fetch_olivetti_faces
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import GaussianNB
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

def load_data():
    print("Loading Olivetti Face Dataset...")
    data = fetch_olivetti_faces(shuffle=True, random_state=42)
    X = data.data
    y = data.target
    return X, y

def train_naive_bayes(X_train, y_train):
    nb_classifier = GaussianNB()
    nb_classifier.fit(X_train, y_train)
    return nb_classifier

def classify_new_sample(model, sample):
    prediction = model.predict([sample])
    return prediction[0]

def main():
    X, y = load_data()

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    nb_model = train_naive_bayes(X_train, y_train)

    y_pred = nb_model.predict(X_test)

    accuracy = accuracy_score(y_test, y_pred)
    print(f"Naive Bayes Classifier Accuracy: {accuracy:.2f}")
    print("\\nClassification Report:\\n", classification_report(y_test, y_pred))
    print("\\nConfusion Matrix:\\n", confusion_matrix(y_test, y_pred))

    fig, axes = plt.subplots(2, 5, figsize=(10, 5))
    for i, ax in enumerate(axes.flat):
        ax.imshow(X_test[i].reshape(64, 64), cmap='gray')
        ax.set_title(f"Pred: {y_pred[i]}, True: {y_test[i]}")
        ax.axis('off')

    plt.tight_layout()
    plt.show()

    new_sample = X_test[0]
    predicted_class = classify_new_sample(nb_model, new_sample)
    print(f"\\nClassifying New Sample (Test Sample 0):")
    print(f"Predicted Class: {predicted_class}, True Class: {y_test[0]}")

if __name__ == "__main__":
    main()
`

function Nine() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-center text-blue-700">Python Code Display</h1>
      <SyntaxHighlighter language="python" style={oneDark} wrapLines={true}>
        {codeString}
      </SyntaxHighlighter>
    </div>
  )
}

export default Nine

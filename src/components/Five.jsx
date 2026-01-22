import React from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

const codeString = `
import numpy as np
import matplotlib.pyplot as plt
from sklearn.neighbors import KNeighborsClassifier

np.random.seed(42)
x = np.random.rand(100).reshape(-1, 1)

y = np.array([1 if xi <= 0.5 else 2 for xi in x[:50]])

X_train = x[:50]
y_train = y
print("First 50 values of X_train and their corresponding y_train labels:")
for i in range(50):
    print(f"x[{i+1}] = {X_train[i][0]:.4f}, Class Label: {y_train[i]}")
X_test = x[50:]

def knn_classification(X_train, y_train, X_test, k_values):
    results = {}
    for k in k_values:
        knn = KNeighborsClassifier(n_neighbors=k)
        knn.fit(X_train, y_train)
        y_pred = knn.predict(X_test)
        results[k] = y_pred
        print(f"\\nk={k} Predictions:")
        print(y_pred)

        plt.scatter(X_train, y_train, color='blue', label='Train Data (Class1=1, Class2=2)')
        plt.scatter(X_test, y_pred, color='red', label=f'Predicted Test Data (k={k})')
        plt.axhline(y=1.5, color='black', linestyle='--')
        plt.xlabel('x values')
        plt.ylabel('Class')
        plt.title(f'KNN Classification with k={k}')
        plt.legend()
        plt.show()
    
    plt.scatter(X_train, y_train, color='blue', label='Training Data', marker='x', s=100)
    plt.axhline(y=1.5, color='black', linestyle='--')
    plt.xlabel('x values')
    plt.ylabel('Class')
    plt.title('KNN Classification for Multiple k-values')
    plt.legend()
    plt.show()

k_values = [1, 2, 3, 4, 5, 20, 30]
knn_classification(X_train, y_train, X_test, k_values)
`

function Five() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-center text-blue-700">Python Code Display</h1>
      <SyntaxHighlighter language="python" style={oneDark} wrapLines={true}>
        {codeString}
      </SyntaxHighlighter>
    </div>
  )
}

export default Five

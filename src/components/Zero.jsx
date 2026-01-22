import React from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

const codeString = `
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.datasets import load_breast_cancer
from sklearn.cluster import KMeans
from sklearn.model_selection import train_test_split
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

def load_data():
    print("Loading Wisconsin Breast Cancer Dataset...")
    data = load_breast_cancer()
    X = data.data
    y = data.target
    return X, y, data.feature_names, data.target_names

def kmeans_clustering(X, n_clusters=2):
    print(f"Performing K-means clustering with {n_clusters} clusters...")
    kmeans = KMeans(n_clusters=n_clusters, random_state=42)
    kmeans.fit(X)
    return kmeans

def visualize_clustering(X, kmeans, y):
    pca = PCA(n_components=2)
    X_pca = pca.fit_transform(X)
    plt.figure(figsize=(8, 6))
    plt.scatter(X_pca[:, 0], X_pca[:, 1], c=kmeans.labels_, cmap='viridis', s=50, alpha=0.7, edgecolors='k')
    plt.scatter(X_pca[:, 0], X_pca[:, 1], c=y, cmap='coolwarm', marker='x', s=100, label="True Labels")
    plt.title("K-means Clustering (Wisconsin Breast Cancer Dataset)")
    plt.xlabel("Principal Component 1")
    plt.ylabel("Principal Component 2")
    plt.legend()
    plt.colorbar()
    plt.show()

def main():
    X, y, feature_names, target_names = load_data()
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    kmeans = kmeans_clustering(X_scaled)
    print(f"Cluster Centers:\\n{kmeans.cluster_centers_}")
    print(f"Cluster Labels: {np.unique(kmeans.labels_)}")
    accuracy = accuracy_score(y, kmeans.labels_)
    print(f"\\nClustering Accuracy: {accuracy:.2f}")
    print("\\nClassification Report:\\n", classification_report(y, kmeans.labels_, target_names=target_names))
    print("\\nConfusion Matrix:\\n", confusion_matrix(y, kmeans.labels_))
    visualize_clustering(X_scaled, kmeans, y)

if __name__ == "__main__":
    main()
`

function Zero() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-center text-blue-700">Python Code Display</h1>
      <SyntaxHighlighter language="python" style={oneDark} wrapLines={true}>
        {codeString}
      </SyntaxHighlighter>
    </div>
  )
}

export default Zero

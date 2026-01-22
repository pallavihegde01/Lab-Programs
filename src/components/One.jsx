// src/components/One.jsx
import React from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

const codeString = `
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import warnings
warnings.filterwarnings('ignore')

df = pd.read_csv(r'C:\\Users\\vijay\\Desktop\\Machine Learning Course Batches\\FDP_ML_6t.csv')

df.head()
df.shape
df.info()
df.nunique()
df.isnull().sum()
df.duplicated().sum()
df['total_bedrooms'].median()

# Handling missing values
df['total_bedrooms'].fillna(df['total_bedrooms'].median(), inplace=True)

for i in df.iloc[:, 2:7]:
    df[i] = df[i].astype('int')

df.head()
df.describe().T

Numerical = df.select_dtypes(include=[np.number]).columns
print(Numerical)

for col in Numerical:
    plt.figure(figsize=(10, 6))
    df[col].plot(kind='hist', title=col, bins=60, edgecolor='black')
    plt.ylabel('Frequency')
    plt.show()

for col in Numerical:
    plt.figure(figsize=(6, 6))
    sns.boxplot(x=df[col], color='blue')
    plt.title(col)
    plt.ylabel(col)
    plt.show()
`

function One() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-center text-blue-700">Python Code Display</h1>
      <SyntaxHighlighter language="python" style={oneDark} wrapLines={true}>
        {codeString}
      </SyntaxHighlighter>
    </div>
  )
}

export default One

import React from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

const codeString = `
import pandas as pd

def load_data(filepath):
    df = pd.read_csv(filepath)
    print("\\nTraining Data:\\n")
    print(df)
    return df

def find_s_algorithm(data):
    attributes = data.iloc[:, :-1].values
    target = data.iloc[:, -1].values
    for i in range(len(target)):
        if target[i] == "Yes":
            hypothesis = attributes[i].copy()
            break
    for i in range(len(target)):
        if target[i] == "Yes":
            for j in range(len(hypothesis)):
                if hypothesis[j] != attributes[i][j]:
                    hypothesis[j] = '?'
    return hypothesis

def main():
    file_path = 'training_data.csv'
    data = load_data(file_path)
    final_hypothesis = find_s_algorithm(data)
    print("\\nMost Specific Hypothesis:", final_hypothesis)

if __name__ == "__main__":
    main()
`

function Four() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-center text-blue-700">Python Code Display</h1>
      <SyntaxHighlighter language="python" style={oneDark} wrapLines={true}>
        {codeString}
      </SyntaxHighlighter>
    </div>
  )
}

export default Four

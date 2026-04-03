const vscode = require("vscode");

const addedLineDecoration = vscode.window.createTextEditorDecorationType({
  backgroundColor: "rgba(0, 255, 100, 0.08)",
  isWholeLine: true,
});

const removedLineDecoration = vscode.window.createTextEditorDecorationType({
  backgroundColor: "rgba(255, 80, 80, 0.08)",
  isWholeLine: true,
});

const addedWordDecoration = vscode.window.createTextEditorDecorationType({
  backgroundColor: "rgba(0, 255, 100, 0.25)",
});

const removedWordDecoration = vscode.window.createTextEditorDecorationType({
  backgroundColor: "rgba(255, 80, 80, 0.25)",
});

function decorate(editor) {
  if (!editor) return;

  const addedLines = [];
  const removedLines = [];
  const addedWords = [];
  const removedWords = [];

  for (let i = 0; i < editor.document.lineCount; i++) {
    const line = editor.document.lineAt(i);
    const text = line.text;

    if (text.startsWith("+") && !text.startsWith("+++")) {
      addedLines.push(line.range);
      addedWords.push(new vscode.Range(i, 1, i, text.length));
    } else if (text.startsWith("-") && !text.startsWith("---")) {
      removedLines.push(line.range);
      removedWords.push(new vscode.Range(i, 1, i, text.length));
    }
  }

  editor.setDecorations(addedLineDecoration, addedLines);
  editor.setDecorations(removedLineDecoration, removedLines);
  editor.setDecorations(addedWordDecoration, addedWords);
  editor.setDecorations(removedWordDecoration, removedWords);
}

function activate(context) {
  vscode.window.visibleTextEditors.forEach(decorate);

  context.subscriptions.push(
    vscode.window.onDidChangeActiveTextEditor(decorate),
    vscode.workspace.onDidOpenTextDocument(() => {
      decorate(vscode.window.activeTextEditor);
    }),
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
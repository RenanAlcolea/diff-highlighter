const vscode = require("vscode");

const addedDecoration = vscode.window.createTextEditorDecorationType({
  backgroundColor: "rgba(0, 255, 0, 0.15)",
  isWholeLine: true,
});

const removedDecoration = vscode.window.createTextEditorDecorationType({
  backgroundColor: "rgba(255, 0, 0, 0.15)",
  isWholeLine: true,
});

function decorate(editor) {
  if (!editor) return;

  const added = [];
  const removed = [];

  for (let i = 0; i < editor.document.lineCount; i++) {
    const line = editor.document.lineAt(i);
    const text = line.text;

    if (text.startsWith("+") && !text.startsWith("+++")) {
      added.push(line.range);
    } else if (text.startsWith("-") && !text.startsWith("---")) {
      removed.push(line.range);
    }
  }

  editor.setDecorations(addedDecoration, added);
  editor.setDecorations(removedDecoration, removed);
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
import ts from 'typescript';

/*** Return the string-literal module specifier of an import or export declaration, if it has one. */
export function getDeclarationModuleSpecifier(node: ts.Node): ts.StringLiteral | undefined {
  return (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
    node.moduleSpecifier !== undefined &&
    ts.isStringLiteral(node.moduleSpecifier)
    ? node.moduleSpecifier
    : undefined;
}

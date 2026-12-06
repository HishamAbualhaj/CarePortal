import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";
function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((item) =>
    item.isDirectory() ? files(join(dir, item.name)) : [join(dir, item.name)],
  );
}
function source(file: string) {
  return ts.createSourceFile(
    file,
    readFileSync(file, "utf8"),
    ts.ScriptTarget.Latest,
    true,
    file.endsWith("tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
}
function runtimeImports(file: string) {
  return source(file)
    .statements.filter(ts.isImportDeclaration)
    .filter((node) => !node.importClause?.isTypeOnly)
    .map((node) => (node.moduleSpecifier as ts.StringLiteral).text);
}
const presentation = files("src/features").filter(
  (file) => file.includes("components") && file.endsWith(".tsx"),
);
describe("container and presentation boundaries", () => {
  it.each(presentation)("%s renders without data-layer imports", (file) => {
    expect(
      runtimeImports(file).filter((path) =>
        /services\/|firebase|@tanstack|\/hooks\/|lib\/api-client|lib\/server|\/containers\//.test(
          path,
        ),
      ),
    ).toEqual([]);
  });
  it.each(presentation)(
    "%s does not own hooks or async data operations",
    (file) => {
      const calls: string[] = [];
      function visit(node: ts.Node) {
        if (
          ts.isCallExpression(node) &&
          ts.isIdentifier(node.expression) &&
          /^(useQuery|useMutation|useSession|useState|useEffect|apiRequest|fetch)$/.test(
            node.expression.text,
          )
        )
          calls.push(node.expression.text);
        ts.forEachChild(node, visit);
      }
      visit(source(file));
      expect(calls).toEqual([]);
    },
  );
  it("keeps route entries free of state and data fetching", () => {
    for (const file of files("src/app").filter((file) =>
      file.endsWith("page.tsx"),
    )) {
      expect(
        runtimeImports(file).filter((path) =>
          /services|firebase|@tanstack|\/hooks\//.test(path),
        ),
      ).toEqual([]);
      expect(readFileSync(file, "utf8")).not.toMatch(
        /\b(useQuery|useMutation|apiRequest)\s*\(/,
      );
    }
  });
  it("keeps JSX and presentation imports out of hooks", () => {
    for (const file of files("src/hooks").filter((file) =>
      file.endsWith(".ts"),
    )) {
      expect(
        runtimeImports(file).filter((path) => path.includes("/components/")),
      ).toEqual([]);
      let jsx = false;
      function visit(node: ts.Node) {
        if (
          ts.isJsxElement(node) ||
          ts.isJsxSelfClosingElement(node) ||
          ts.isJsxFragment(node)
        )
          jsx = true;
        ts.forEachChild(node, visit);
      }
      visit(source(file));
      expect(jsx, file).toBe(false);
    }
  });
  it("keeps HTTP and Firebase transport inside services", () => {
    for (const file of files("src/hooks").filter((file) =>
      file.endsWith(".ts"),
    )) {
      expect(
        runtimeImports(file).filter((path) =>
          /firebase|lib\/api-client/.test(path),
        ),
      ).toEqual([]);
    }
  });
});

import path from 'path';
import ts from 'typescript';

const root = path.resolve(__dirname, '../..');

// tsconfig.json sets `skipLibCheck`, so `yarn validate:typescript` does not
// type check .d.ts files, including the ones in typings/. Apps that keep the
// default (`skipLibCheck: false`) do check them, so an error there breaks
// their `tsc` run even though ours passes. Check typings/ the way they do.
describe('TypeScript declarations', () => {
  it('have no type errors when checked without skipLibCheck', () => {
    const {config} = ts.readConfigFile(
      path.join(root, 'tsconfig.json'),
      ts.sys.readFile,
    );
    const {options, fileNames} = ts.parseJsonConfigFileContent(
      config,
      ts.sys,
      root,
    );
    const program = ts.createProgram(fileNames, {
      ...options,
      skipLibCheck: false,
    });

    // Only report errors in our own declarations: those in react-native's
    // and other dependencies' typings are out of our control.
    const typingsDir = path.join(root, 'typings') + path.sep;
    const diagnostics = program
      .getSourceFiles()
      .filter(
        (file) =>
          file.isDeclarationFile &&
          path.resolve(file.fileName).startsWith(typingsDir),
      )
      .flatMap((file) => [
        ...program.getSyntacticDiagnostics(file),
        ...program.getSemanticDiagnostics(file),
      ]);

    expect(
      ts.formatDiagnostics(diagnostics, {
        getCanonicalFileName: (fileName) => fileName,
        getCurrentDirectory: () => root,
        getNewLine: () => '\n',
      }),
    ).toBe('');
  });
});

const TEST_FILE_PATTERN =
  /(\.(test|spec)\.(ts|tsx|mts|mjs|js)$)|((^|\/)test_[^/]*\.py$)/

export function isTestFile(file) {
  return TEST_FILE_PATTERN.test(file)
}

// Testes ficam em tests/, espelhando src/: nenhum arquivo de teste dentro de uma pasta src/.
export function testsInsideSrc(files) {
  return files.filter((file) => isTestFile(file) && /(^|\/)src\//.test(file))
}

const lessonNumbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']
const lessonSpecialSigns = ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '-', '_', '=', '+']
const lessonRightHandSymbols = ['`', '~', '[', '{', ']', '}', '\\', '|', ';', ':', "'", '"', ',', '<', '.', '>', '/', '?']

const lessonKeyboardTop = [...lessonNumbers, ...lessonSpecialSigns]
const lessonAllRareChars = [...lessonNumbers, ...lessonSpecialSigns, ...lessonRightHandSymbols]

const spacing = 4
const newLineSpacing = 25

function generateScript(charsArray, scriptLength) {
  let script = []
  for (let i = 0; i < scriptLength - 1; i++) {
    const newChar = rollChars(charsArray)
    script.push(newChar)
  }

  script = addSpaces(script, spacing)
  script = addNewLines(script, newLineSpacing)
  return script.join('')
}

function rollChars(charsArray) {
  const length = charsArray.length
  const index = Math.floor(Math.random() * length)
  return charsArray[index]
}

function addSpaces(script, spacing) {
  return addWhitespace(script, spacing, ' ')
}

function addNewLines(script, spacing) {
  return addWhitespace(script, spacing, '\n')
}

function addWhitespace(script, spacing, char) {
  const newScript = [...script]
  let currentIndex = spacing - 1

  while (newScript.length > currentIndex) {
    newScript.splice(currentIndex, 0, char)
    currentIndex = currentIndex + spacing + 1
  }
  return newScript
}

console.log(generateScript(lessonNumbers, 240))

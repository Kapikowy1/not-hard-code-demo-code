
export const funCodeString="function ultimateCodeWisdom(levelOfUnderstanding:number) {\n" +
    "        // Jeśli nie rozumiesz kodu, zwracamy ostrzeżenie\n" +
    "        if (levelOfUnderstanding < 5) {\n" +
    "            return \"💀 Uwaga! Kopiujesz kod bez zrozumienia... zginiesz w bugach!\";\n" +
    "        }\n" +
    "\n" +
    "        // Jeśli rozumiesz trochę\n" +
    "        if (levelOfUnderstanding < 8) {\n" +
    "            return \"🤔 Hmm... trochę rozumiesz, ale wciąż patrzysz na StackOverflow...\";\n" +
    "        }\n" +
    "\n" +
    "        // Jeśli naprawdę kumasz\n" +
    "        return `🧠🎉 Brawo! Rozumiesz, co robisz! Kod się nie buntuje! ${Array(3).fill(\"🚀 Keep coding!\").join(\" \")}` ;\n" +
    "    }"



export const funCodeStringMobile=`function ultimateCodeWisdom(levelOfUnderstanding:number) {
// Jeśli nie rozumiesz kodu, zwracamy ostrzeżenie 
if (levelOfUnderstanding < 5) {
    return \"💀 Uwaga! Kopiujesz kod  bez zrozumienia !\";
}
// Jeśli rozumiesz trochę
if (levelOfUnderstanding < 8) {
    return \"🤔 Hmm... trochę rozumiesz,\n       ale wciąż patrzysz na StackOverflow...\";
}
// Jeśli naprawdę kumasz
    return \`🧠🎉 Brawo! Rozumiesz,\n         co robisz! Kod się nie buntuje!\n           {Array(3).fill(\"🚀 Keep coding!\")\n            .join(\" \")} 
}
`
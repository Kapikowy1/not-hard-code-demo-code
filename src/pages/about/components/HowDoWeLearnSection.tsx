import {funCodeString, funCodeStringMobile} from "../../../assets/const/texts.ts";
import {Button} from "antd";
// @ts-ignore
import SyntaxHighlighter from 'react-syntax-highlighter';
import {docco} from 'react-syntax-highlighter/dist/esm/styles/hljs';
import {useState} from "react";
import {isMobile} from "react-device-detect";

const HowDoWeLearnSection=()=>{
    const [understandingValue, setUnderstandingValue]=useState<number>(0);
    const [programOutPutString, setProgramOutPutString]=useState<string>("");

    function ultimateCodeWisdom(levelOfUnderstanding:number) {
        if(!levelOfUnderstanding){
            return "💀 Uwaga! Kopiujesz kod bez zrozumienia... zginiesz w bugach!"
        }

        // Jeśli nie rozumiesz kodu, zwracamy ostrzeżenie
        if (levelOfUnderstanding < 5) {
            return "💀 Uwaga! Kopiujesz kod bez zrozumienia... zginiesz w bugach!";
        }

        // Jeśli rozumiesz trochę
        if (levelOfUnderstanding < 8) {
            return "🤔 Hmm... trochę rozumiesz, ale wciąż patrzysz na StackOverflow...";
        }

        // Jeśli naprawdę kumasz
        return `🧠🎉 Brawo! Rozumiesz, co robisz! Kod się nie buntuje! ${Array(3).fill("🚀 Keep coding!").join(" ")}` ;
    }

    return (
        <section
            className="seo-panel about-section"
            style={{alignItems:"flex-end"}}
        >

            <SyntaxHighlighter
                customStyle={{
                    backgroundColor: "black",
                    color: "white",
                    borderRadius: "3px",
                    fontSize: isMobile ? "0.7rem":"1.2rem",
                    textAlign: "left",
                }}
                language="javascript" style={docco}>
                {(isMobile ? funCodeStringMobile.trim() : funCodeString)}
                {/*{isMobile ?funCodeStringMobile :funCodeString}*/}
            </SyntaxHighlighter>

            <div style={{display:'flex'}}>
                <div >
                    <div style={{textAlign:'left'}}>
                        Wpisz wartość zrozumienia:
                    </div>
                    <div style={{display:'flex', gap:'10px'}}>
                        <input
                            value={understandingValue}
                            onChange={(e) => {
                                const val = e.target.value;
                                // pozwól tylko na cyfry (0-9)
                                if (/^\d*$/.test(val)) {
                                    setUnderstandingValue(Number(val));
                                }
                            }}
                            placeholder="Wpisz liczbę"
                        />
                        <Button
                            type="primary"
                            onClick={()=>{
                                setProgramOutPutString(ultimateCodeWisdom(understandingValue))
                            }}
                        >
                            Uruchom kod
                        </Button>
                    </div>

                    <div>
                        <p style={{textAlign:'left'}}>Wynik:</p>
                        <div>{programOutPutString}</div>
                    </div>
                </div>
            </div>

            <div>
                <p style={{textAlign:'left'}}><strong> Jak uczymy ?</strong></p>
                <p style={{textAlign:'left'}}>
                    Skupiamy się na zrozumieniu kodu, a nie tylko na jego kopiowaniu. Uczymy w języku prostym,
                    tłumacząc każdy krok tak, aby kursanci wiedzieli, co robią i dlaczego. Nasze zajęcia są
                    przystępne, nawet dla osób, które dopiero zaczynają swoją przygodę z IT.
                </p>
            </div>
        </section>
    )
}

export default HowDoWeLearnSection;
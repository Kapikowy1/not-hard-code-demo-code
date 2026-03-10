const CourseAdditionalInfo =()=>{

    return(
        <div className={'desc-card-style'}>
            <div className={'divider'}></div>

            <h2 style={{fontSize: "28px", marginBottom: "16px"}}>Czego się nauczysz</h2>

            <p style={{color: "#555", lineHeight: 1.7}}>
                Podczas kursu będziesz pracować w ramach uporządkowanych modułów skupiających się
                na praktycznych umiejętnościach. Program został zaprojektowany tak, aby stopniowo
                zwiększać poziom trudności, przy zachowaniu komfortowej krzywej nauki.
            </p>

            <p style={{color: "#555", lineHeight: 1.7}}>
                Ostateczny harmonogram i podział lekcji będą ewoluować w miarę dopracowywania kursu.
                Naszym celem jest zapewnienie jak najlepszego doświadczenia edukacyjnego, opartego
                na feedbacku i realnych postępach uczestników.
            </p>
        </div>
    )
}

export default CourseAdditionalInfo;
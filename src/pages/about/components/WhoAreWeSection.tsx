
const WhoAreWeSection = () => {
    // const images = [IMAGES.team, IMAGES.PC, IMAGES.programming_people, IMAGES.team, IMAGES.PC, IMAGES.programming_people]; // index 0 = team, index 1 = frog
    // const [currentIndex, setCurrentIndex] = useState(0);

    // const MAX_INDEX = 5;
    //
    // const nextImage = () => {
    //     setCurrentIndex(prev =>
    //         Math.min(prev + 1, MAX_INDEX)
    //     );
    // };
    //
    // const prevImage = () => {
    //     setCurrentIndex(prev =>
    //         Math.max(prev - 1, 0)
    //     );
    // };

    return (
        <section
            className="seo-panel about-section"
            style={{
                display: "flex",
                flexDirection: "column",
                gap: 20,
                alignItems: "center",
                width: "100%",
                boxSizing: "border-box"
            }}
        >
            {/*<div className="flex-center">*/}
                {/*<img*/}
                {/*    className="about-caurosel-image"*/}
                {/*    src={images[currentIndex]} // aktualny obrazek*/}
                {/*    alt={`Członek zespołu ${currentIndex + 1}`}*/}
                {/*/>*/}

                {/*<img*/}
                {/*    className="about-caurosel-image c-hide"*/}
                {/*    src={images[currentIndex + 1]} // aktualny obrazek*/}
                {/*    alt={`Członek zespołu ${currentIndex + 2}`}*/}
                {/*/>*/}

                {/*<img*/}
                {/*    className="about-caurosel-image c-hide"*/}
                {/*    src={images[currentIndex + 2]} // aktualny obrazek*/}
                {/*    alt={`Członek zespołu ${currentIndex + 3}`}*/}
                {/*/>*/}


                {/*<button*/}
                {/*    className="carousel-arrow"*/}
                {/*    style={{left: '1rem'}}*/}
                {/*    onClick={prevImage}*/}
                {/*>*/}
                {/*    {"<"}*/}
                {/*</button>*/}
                {/*<button*/}
                {/*    className="carousel-arrow"*/}
                {/*    style={{right: '1rem'}}*/}
                {/*    onClick={nextImage}*/}
                {/*>*/}
                {/*    {">"}*/}
                {/*</button>*/}
            {/*</div>*/}
            <div>
                <div>
                    <p style={{textAlign:'left'}}> <strong>Kim jesteśmy ?</strong></p>
                    <p style={{textAlign:'left'}}>
                        Jesteśmy zespołem pasjonatów IT – w naszej drużynie znajduje się
                        fullstack developer z naciskiem na frontend oraz specjalista od
                        backendu. Łączymy doświadczenie i pasję, aby tworzyć kursy, które
                        naprawdę uczą.
                    </p>
                </div>

                <div>
                    <p style={{textAlign:'left'}}><strong>Nasza misja</strong></p>
                    <p style={{textAlign:'left'}}>
                        Naszym celem jest prowadzenie prostych i przejrzystych kursów dla
                        osób bez doświadczenia w IT lub z minimalnymi podstawami. Chcemy,
                        aby każdy kursant mógł rozwinąć swoje umiejętności w praktyczny
                        sposób.
                    </p>
                </div>
            </div>

        </section>
    );
};

export default WhoAreWeSection;

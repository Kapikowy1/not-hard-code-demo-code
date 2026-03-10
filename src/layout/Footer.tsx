import { useState } from "react";
import { Modal } from "antd";

const Footer = () => {
    const [showCredits, setShowCredits] = useState(false);

    return (
        <footer className="site-footer">
            <div className="site-footer-content-container">

                <div
                    className="flex-center f-dir-col"
                    style={{ justifyContent: "flex-start", cursor: "pointer", width: "70%" }}
                >
                    <div className={'flex-center f-dir-col gap-1'} style={{textAlign:"left"}}>
                        <span style={{fontWeight: "bold", alignSelf:"flex-start"}}>
                            NotHardCoding
                        </span>
                        <div>
                            Naszym celem jest prowadzenie prostych i przejrzystych kursów dla osób bez doświadczenia
                            w IT.
                        </div>
                    </div>




                </div>

                <div>
                    <span style={{ fontSize:'1.1rem' }}>Linki:</span>
                    <ul className={'gap-1'} style={{listStyle:'none', display:'flex', flexDirection:'column', textAlign:'left', padding:0}}>
                        <li><a href="/about">O nas</a></li>
                        <li><a href="/contact">Kontakt</a></li>
                    </ul>
                </div>
            </div>

            <div style={{textDecoration:'underline', fontSize:'1.1rem'}} onClick={() => setShowCredits(true)}>
                Credits ▼
            </div>

            <p>© 2026 NotHardCoding. All rights reserved.</p>


            <Modal
                title="Autorzy grafik oraz ikon"
                open={showCredits}
                onCancel={() => setShowCredits(false)}
                footer={null}
                centered
            >
                <ul className="credits-list">
                    <li>
                        <a href="https://www.freepik.com/free-vector/digital-white-background-with-binary-code-algorithm-numbers_310506847.htm" target="_blank" rel="noopener noreferrer">
                            Image by starline on Freepik
                        </a>
                    </li>
                    <li>
                        <a href="https://www.freepik.com/free-vector/isometric-online-education-concept_4471360.htm" target="_blank" rel="noopener noreferrer">
                            Image by pikisuperstar on Freepik
                        </a>
                    </li>
                </ul>
            </Modal>

        </footer>
    );
};

export default Footer;

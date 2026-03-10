import {Card, Input} from "antd";
import {IMAGES} from "../../assets/themes.tsx";
import {isMobile} from "react-device-detect";
import {ArrowRightOutlined} from "@ant-design/icons";
import {useEffect} from "react";
import {scrollById} from "../../utility/globalUtility.ts";

const { TextArea } = Input;

const Contact = () => {

    useEffect(() => {
        scrollById('contact-header')
    },[])

    return (
        <div
            className="flex-center f-dir-col new-page-container"
            style={{
                backgroundImage: `url(${IMAGES.bg_coding})`,
                padding: isMobile ? "1rem 0" : "",
            }}
            id="main"
        >

            <div className={'flex-center f-dir-col'} style={{backgroundColor: "rgb(255, 255, 255, 0.7)", maxWidth: "100vw"}}>
                <h1 id={'contact-header'} style={{ marginBottom: "20px", textAlign:'center'}}>Kontakt</h1>

                <div
                    className={'layout-with-form'}
                >

                    <Card className={'card-style'}>
                        <h2 style={{ fontSize: "24px", marginBottom: "20px", textAlign:'center' }}>Wyślij nam wiadomość</h2>

                        <div className={'get-course-form-container'} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                            <div style={{ display: "flex", flexDirection: "column" }}>
                                <label htmlFor="name">Imię</label>
                                <Input id="name" />
                            </div>

                            <div style={{ display: "flex", flexDirection: "column" }}>
                                <label htmlFor="email">Email</label>
                                <Input id="email" type="email"  />
                            </div>

                            <div style={{ display: "flex", flexDirection: "column", gridColumn: "1 / span 2" }}>
                                <label htmlFor="subject">Temat</label>
                                <Input id="subject"  />
                            </div>

                            <div style={{ display: "flex", flexDirection: "column", gridColumn: "1 / span 2" }}>
                                <label htmlFor="message">Wiadomość</label>
                                <TextArea id="message" rows={6} />
                            </div>

                            <button
                                className={`flex-center gap-1 btn primary-btn-second ${isMobile ? "btn-medium" : "btn-large"}`}
                                style={{gridColumn: "1 / span 2"}}
                            >
                                <div
                                    style={{fontWeight:'bold', fontSize:'1.15rem'}}
                                    onClick={()=>{
                                        alert('Obsługa formularza już wkrótce =)')
                                    }}
                                >
                                    Wyślij wiadomość
                                </div>
                                <ArrowRightOutlined style={{fontSize: "1.3rem"}}/>
                            </button>
                        </div>
                    </Card>

                    <Card className={'card-style'}>
                        <h2 style={{ fontSize: "24px", marginBottom: "16px" }}>Skontaktuj się z nami</h2>
                        <p style={{ color: "#555", marginBottom: "20px" }}>
                            Jesteśmy tutaj, aby Ci pomóc. Jeśli masz pytania, uwagi lub potrzebujesz wsparcia,
                            napisz wiadomość lub zadzwoń.
                        </p>

                        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                            <div>Email: support@example.com</div>
                            <div>Telefon: +48 555 444 333</div>
                            <div>Adres: ul. Testowa 12</div>
                        </div>
                    </Card>
                </div>

                <div className={'desc-card-style'} style={{marginBottom: "3rem"}}>
                    <p style={{ color: "#555", lineHeight: 1.7 , fontSize:'1.2rem', textAlign:"center" }}>
                        Twoja opinia pomaga nam ulepszać naszą platformę. Nie wahaj się dzielić swoimi uwagami —
                        doceniamy każdą wiadomość, którą otrzymujemy.
                    </p>
                </div>
            </div>

        </div>
    );
};

export default Contact;

import {Card, Input} from "antd";
import {isMobile} from "react-device-detect";
import {ArrowRightOutlined} from "@ant-design/icons";

const CourseForm = () => {
    const {TextArea} = Input;

    return (
        <Card className={'card-style'}>
            <h2 style={{fontSize: "24px", textAlign:'center', marginTop:0}}>Dane</h2>

            <div className={'get-course-form-container'} style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px"}}>

                <div style={{ display: "flex", flexDirection: "column" }}>
                    <label htmlFor="firstName">Imię</label>
                    <Input id="firstName" />
                </div>

                <div style={{ display: "flex", flexDirection: "column" }}>
                    <label htmlFor="lastName">Nazwisko</label>
                    <Input id="lastName" />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gridColumn: "1 / span 2" }}>
                    <label htmlFor="email">Email</label>
                    <Input id="email" type="email" />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gridColumn: "1 / span 2" }}>
                    <label htmlFor="paymentMethod">Preferowana metoda płatności</label>
                    <Input id="paymentMethod" />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gridColumn: "1 / span 2" }}>
                    <label htmlFor="notes">Dodatkowe uwagi (opcjonalnie)</label>
                    <TextArea id="notes" rows={4} />
                </div>

                <button
                    className={`flex-center gap-1 btn primary-btn-second ${isMobile ? "btn-medium" : "btn-large"}`}
                    style={{gridColumn: "1 / span 2"}}
                >
                    <div
                        onClick={()=>{
                            alert('Obsługa formularza już wkrótce =)')
                        }}
                    > Zapisz się teraz</div>
                    <ArrowRightOutlined style={{fontSize: "1.3rem"}}/>
                </button>
            </div>
        </Card>
    )
}

export default CourseForm;
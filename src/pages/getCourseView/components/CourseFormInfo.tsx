import {Card} from "antd";


const CourseFormInfo =()=>{

    return(
        <Card className={'card-style'}>
            <h2 style={{fontSize: "24px", marginBottom: "16px"}}>O kursie</h2>

            <p style={{color: "#555", marginBottom: "20px"}}>
                Ten kurs został zaprojektowany tak, aby przeprowadzić Cię od podstaw
                do zaawansowanych zagadnień. Niezależnie od tego, czy dopiero zaczynasz,
                czy chcesz doszlifować swoje umiejętności, program oferuje
                uporządkowane lekcje, ćwiczenia oraz praktyczne zadania.
            </p>

            <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
                <div><b>Czas trwania:</b> 8–12 tygodni</div>
                <div><b>Poziom:</b> Początkujący → Średniozaawansowany</div>
                <div><b>Język:</b> Polski (PL)/ Angielski (ENG)</div>
                <div><b>Format:</b> Spotkania online</div>
            </div>
        </Card>
    )
}

export default CourseFormInfo;
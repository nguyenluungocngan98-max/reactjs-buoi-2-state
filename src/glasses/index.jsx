import { useState } from "react";
import Header from "./header";
import Content1 from "./content_1";
// import Content2 from "./content_2";
import ListGlasses from "./list_glasses";
import dataGlasses from "./dataGlasses.json";

function GlassesApp() {
    const [glassSelected, setGlassSelected] = useState(dataGlasses[0]);

    const handleSelectGlass = (glass) => {
        setGlassSelected(glass);
    };
    return (
        <div className="min-h-screen bg-cover bg-center" style={{backgroundImage: "url('/background.jpg')"}}>
            <Header />

            <div className="container mx-auto py-10">
                <div className="grid grid-cols-2 gap-10">
                    <Content1 glass={glassSelected} />
                </div>
                <ListGlasses
                    data={dataGlasses}
                    onSelect={handleSelectGlass}
                />
            </div>
        </div>
    );
}
export default GlassesApp;

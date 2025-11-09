import photo_1 from "../assets/image/photo_1.webp";
import photo_2 from "../assets/image/photo_2.jpg";
import photo_3 from "../assets/image/photo_3.webp";
import photo_4 from "../assets/image/photo_4.webp";
import Card from "./Card/Card";




function OriginalCard() {
    return (
        <section>
            <div className="container">
                <div className="row">


                <div id="div1_id" className="py-5 mt-5">
                    <h3 className="text-white text-center">shelf books</h3>
                    <p className="text-white text-center">In the section, we showed you cards that each perform a specific
                        function.</p>
                </div>



                    <div className="col-6 col-md-3">
                        <Card title="Create Book" text="Here it is used to make new books." btntitle="Create Book" img={photo_1}></Card>
                    </div>


                    <div className="col-6 col-md-3">
                        <Card title="See books" text="Here about seeing all the books on any subject." btntitle="See books" img={photo_2}></Card>
                    </div>


                    <div className="col-6 col-md-3">
                        <Card title="Delete book" text="Here you can delete any book you want." btntitle="Delete book" img={photo_3}></Card>
                    </div>


                    <div className="col-6 col-md-3">
                        <Card title="Update book" text="Here you can edit any book you want." btntitle="Update book" img={photo_4}></Card>
                    </div>

                </div>
            </div>
        </section>
    );
}





export default OriginalCard;
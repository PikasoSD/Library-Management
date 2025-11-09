import photo_1 from "../../assets/image/photo_1.webp";
import photo_2 from "../../assets/image/photo_2.jpg";
import photo_3 from "../../assets/image/photo_3.webp";
import photo_4 from "../../assets/image/photo_4.webp";
import "../Card/Card.css";





function Card(props) {
    return (
        <section className="">
        <div className="container">
            <div className="row">


{/* card */}
                <div className="card" style={{ width: "18rem" }}>
                    <img src={props.img} className="img-fluid mt-2" alt="..."/>
                    <div className="card-body">
                        <h5 className="card-title text-white">{props.title}</h5>
                        <p className="card-text text-white">
                            {props.text}
                        </p>
                        <a id="Createid" href="#" target="_blank" className="btn mt-5">{props.btntitle}</a>
                    </div>
                </div>


            </div>
        </div>
    </section>

    );
}




export default Card;
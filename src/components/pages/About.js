
import { useSearchParams } from "react-router-dom";
import User from "./User";
import UserClass from "./UserClass";
import {Component} from "react";
class About extends Component {
    constructor(props) {
        super(props);
        console.log("Parent contructor");
    }


    componentDidMount() {
        console.log("Parent did mount");
    }

    render() {
        console.log("Parent render");
        return         <>
            <div className="about-us">
                <h3>About us ({name})</h3>
                <span>Get started with React js</span>
            </div>
             
            <hr />
            <UserClass name="First" location="Jaipur"/>
           
        </>
    }
}


/* 
const About = () => {
    const [params] = useSearchParams();
    const name = params.get("name") || "no name";

    return (
        <>
            <div className="about-us">
                <h3>About us ({name})</h3>
                <span>Get started with React js</span>
            </div>
             
            <hr />
            <UserClass name="Mr. Vikas Sharma" location="Jaipur"/>
        </>
    )
}
*/
export default About;

import { useSearchParams } from "react-router-dom";
const About = () => {
    const [params] = useSearchParams();
    const name = params.get("name") || "no name";
    
    return (
        <div className="about-us">
            <h3>About us ({name})</h3>
            <span>Get started with React js</span>
        </div>
    )
}
export default About;
import Artemis from '../image/Profile.png';
function Student(props) {
    return(
        <div>
            <img src={Artemis} alt='Profile' width={300}/>
            <br />
            ID: {props.stdInfo.stdid}
            <br />
            Name: {props.stdInfo.name} 
            <br />
            Section: {props.stdInfo.sect}
        </div>
    )
}
export default Student;
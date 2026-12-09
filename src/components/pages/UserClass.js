import React from "react";
class UserClass extends React.Component { 
   constructor(props) {
    super(props);

    this.state= {
        count:1
    };
    console.log(` -${this.props.name} child contructor`);
   }

   componentDidMount()  {
    console.log(` -${this.props.name} child did mount`);
   }

    render() {
        console.log(` -${this.props.name} child render`);
        let {name} = this.props;
        let {count2} = this.state;
        return (
            <>
            <h2>Name: {name}</h2>
            <h4>Infosys</h4>
            <p>Sr.software Engineer</p>
            <p>{this.props.location}</p>
            <div>  {this.state.count}</div>
            <button onClick={() => {
                this.setState({
                    count:this.state.count + 2
                })
            }}>Update Count by 2</button>
            </>
        )
    }
}

export default UserClass;
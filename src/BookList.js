import React from 'react'
var title="Ideas and Opinion";
var imgpath="https://m.media-amazon.com/images/I/610jKE0mMlL._SY522_.jpg";
var author="Alert Einstein";
var person={name:"Amit",age:21,phone:"99876566777"};
var samplearr=[{id:100,name:"Amit",age:21},{id:101,name:"Roahn",age:22}];
 const BookList = () => {
  return (
    <div className='myclass'>
    <Book1 title="Ideas and Opinion" 
    imgpath="https://m.media-amazon.com/images/I/610jKE0mMlL._SY522_.jpg" 
    author="Alert Einstein" 
    genore="Biography">Book1</Book1>
        <Book1 title="The Brothers" imgpath="https://m.media-amazon.com/images/I/810KWZNJ-yL._SL1500_.jpg" author="Stephen Kinzer">Book2</Book1>
        <Book1 title="The Honest Book of Presidents" imgpath="https://m.media-amazon.com/images/I/810TziR5jML._SL1500_.jpg" author="by Prager University" genore="Biography">Book3</Book1>
        
    </div>)
}
var Book1=(props)=>{
    var{title,imgpath,author,genore,children}=props;
    return (<div className='mybook'>
            {/* <h3>{props.title}</h3>
            <img src={props.imgpath} alt="not found" width="150px"/>
            <h3>{props.author}</h3> */}
            <h3>{title}</h3>
            <img src={imgpath} alt="not found" width="150px"/>
            <h3>{author}</h3>
            <h3>{genore}</h3>
            <h4>{children}</h4>
            </div>)
}

var Book=()=>{
    return (
    <div>
        {/* <h3>Ideas and Opinion</h3>
        <img src="https://m.media-amazon.com/images/I/610jKE0mMlL._SY522_.jpg" alt="not found" width="170px" >
        </img>
        <h3>Alert Einstein</h3> */} */}
        <h3>{title}</h3>
        <img src={imgpath} alt="not found" width="100px"/>
        <h3>{author}</h3>
        {/* <h3>{person.name}---{person.age}----{person.phone}</h3>
        <h3>{samplearr[0].id}--{samplearr[0].name}--{samplearr[0].age}</h3>
        <h3>{samplearr[1].idgenore}--{samplearr[1].name}--{samplearr[1].age}</h3> */}
    </div>)
}
export default BookList;
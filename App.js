import React from 'react';
import ReactDOM from 'react-dom/client';


/**
 * 
 * <div id="parent">
 *     <div id="child1">
 *          <h1>I am an h1 tag</h1>
 *          <h2>I am an h2 tag</h2>
 *     </div>
 *     <div id="child2">
 *          <h1>I am an h1 tag</h1>
 *          <h2>I am an h2 tag</h2>
 *     </div>
 * </div>
 * 
 */
const Title = ()=>(
    <h1 className='head'>React By Hemakiran</h1>
)

const HeadingComponent = ()=>(
    <div id="container">
    <Title />
    <h1 className="heading">React Functional component</h1>
    </div>
)
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<HeadingComponent />);
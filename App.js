// const heading = React.createElement("h1",{id:"heading" ,xyz : "abc"},"hello world");
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);

const headings = React.createElement("div",{id:"parent"},
    [React.createElement("div",{id:"child"},
    [React.createElement("h1",{},"hello World"),
    React.createElement("h3",{},"hello World")]),
    
    React.createElement("div",{id:"child2"},
    [React.createElement("h1",{},"hello World"),
    React.createElement("h3",{},"hello World")
    ])
]);
    const root = ReactDOM.createRoot(document.getElementById("root"));
    root .render(headings);
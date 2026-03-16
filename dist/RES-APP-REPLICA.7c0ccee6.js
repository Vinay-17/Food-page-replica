const heading = React.createElement("div", {
    id: "parent"
}, [
    React.createElement("div", {
        id: "child1"
    }, [
        React.createElement("h1", {
            id: "child11"
        }, "I am h1 tag"),
        React.createElement("h2", {
            id: "child12"
        }, "I am h2 tag")
    ]),
    React.createElement("div", {
        id: "child2"
    }, [
        React.createElement("h1", {
            id: "child21"
        }, "I am h1 tag"),
        React.createElement("h2", {
            id: "child22"
        }, "I am h2 tag")
    ])
]);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);

//# sourceMappingURL=RES-APP-REPLICA.7c0ccee6.js.map

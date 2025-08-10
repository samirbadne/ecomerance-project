function Project() {
    return ( <
        div className = "mt-10 px-4" >
        <
        div className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto" > { /* Project 1 */ } <
        div className = "w-full" >
        <
        img className = "w-full h-64 object-cover rounded"
        src = "https://tse2.mm.bing.net/th/id/OIP.l8y6uf77FE4O5j8LHJE9QwHaHa?r=0&w=1000&h=1000&rs=1&pid=ImgDetMain&o=7&rm=3"
        alt = "Project 1" /
        >
        { /* Optional Button */ } { /* <button className="bg-blue-500 mt-2 w-full border-2 rounded-lg text-white h-10">Project One</button> */ } <
        /div>

        { /* Project 2 */ } <
        div className = "w-full" >
        <
        img className = "w-full h-64 object-cover rounded"
        src = "https://digitalfactoryindia.com/wp-content/uploads/2023/02/best-web-development-company.png"
        alt = "Project 2" /
        >
        { /* <button className="bg-blue-500 mt-2 w-full border-2 rounded-lg text-white h-10">Project Two</button> */ } <
        /div>

        { /* Project 3 */ } <
        div className = "w-full" >
        <
        img className = "w-full h-64 object-cover rounded"
        src = "https://www.batterseawebexpert.com/wp-content/uploads/2023/08/web-development-img.webp"
        alt = "Project 3" /
        >
        { /* <button className="bg-blue-500 mt-2 w-full border-2 rounded-lg text-white h-10">Project Three</button> */ } <
        /div> < /
        div > <
        /div>
    );
}

export default Project;
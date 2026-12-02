import data from "../Data";
import Movie from "./Movie";
import { useState } from "react";

const  MovieList= () => {
    return ( 
        <section>
        <Movie title = "spiderman" author= "marvel"/>
        <Movie title = "thor" author= "marvel"/>
        <Movie title = "iron-man" author= "marvel"/>
        </section>
     );
}
 
export default MovieList;
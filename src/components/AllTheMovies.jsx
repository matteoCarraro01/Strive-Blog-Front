import { useEffect, useState } from "react";
import SingleBook from './SingleMovie';
import CommentArea from "./CommentArea";
import { Container, Row, Col } from 'react-bootstrap';

function AllTheMovies() {

    const [movies, setMovies] = useState([])

    useEffect(() => {
        fetch("http://localhost:3000/blogPosts")
            .then(res => res.json())
            .then(data => {
                console.log(data)
                setMovies(data)
            })
            .catch(err => console.log(err))
    }, [])

    return (
        <>
            {movies.map(movie => (
                <SingleBook key={movie._id} book={movie} setSelectedBook={setMovies} />
            ))}






        </>
    )

}

export default AllTheMovies;
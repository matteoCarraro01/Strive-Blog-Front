import { useEffect, useState } from "react";
import SingleMovie from './SingleMovie';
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


    function setSelectedMovie() {

    }

    return (
        <Container className="movies-container">
            <Row>
                {movies.map(movie => (
                    <Col key={movie._id} xs={12} sm={6} md={4} lg={3}>
                        <SingleMovie
                            movie={movie}
                            setSelectedMovie={setSelectedMovie}
                        />
                    </Col>
                ))}
            </Row>
        </Container>
    )


}

export default AllTheMovies;
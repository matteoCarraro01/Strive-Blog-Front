
import { Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router';

function SingleMovie({ movie, setSelectedMovie, selectedMovie }) {

    return (


        <Card
            className={`movie-card h-100 ${selectedMovie?.asin === movie.asin ? "border border-danger border-3" : ""}`}
            data-testid='movieCard' onClick={() => setSelectedMovie(movie)}
            style={{ cursor: "pointer" }}
        >

            {/* <Link to={`/${movie.asin}`}>
                    <Card.Img
                        variant="top"
                        src={movie.img}
                    />
                </Link> */}
            <Card.Img
                variant="top"
                src={movie.cover}
            />

            <Card.Body className="d-flex flex-column">

                <Card.Title className="movie-title">
                    {movie.title}
                </Card.Title>

                <Card.Text className="movie-price">
                    {movie.price}
                </Card.Text>

                <Button
                    as={Link}
                    to={`/${movie._id}`}
                    variant="primary"
                    className="mt-auto"
                >
                    Guarda
                </Button>

            </Card.Body>

        </Card>


    )
}

export default SingleMovie;

import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import CommentArea from '../components/CommentArea'
import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'
import { Container, Row, Col } from 'react-bootstrap'

function MovieDetail() {

    const { asin } = useParams()
    const [movie, setMovie] = useState()

    useEffect(() => {
        const selectedMovie = movies.find((movie) => asin == movie.asin)
        setMovie(selectedMovie)
    }, [asin])

    if (!movie) {
        return <h2 className='text-center mt-5'>Film non trovato</h2>
    }

    return (

        <Container className="mt-4">

            <Row>

                <Col md={8}>

                    <Card className="shadow-sm">

                        <Row className="g-0">

                            <Col md={4}>
                                <Card.Img src={movie.img} />
                            </Col>

                            <Col md={8}>
                                <Card.Body>

                                    <Card.Title>
                                        {movie.title}
                                    </Card.Title>

                                    <Card.Text className="text-primary fs-5">
                                        € {movie.price}
                                    </Card.Text>

                                    <Button variant="primary">
                                        Acquista
                                    </Button>

                                </Card.Body>
                            </Col>

                        </Row>

                    </Card>

                </Col>


                <Col md={4}>

                    <Card className="shadow-sm">

                        <Card.Body>

                            <Card.Title>
                                Recensioni
                            </Card.Title>

                            <CommentArea asin={movie.asin} />

                        </Card.Body>

                    </Card>

                </Col>

            </Row>

        </Container>

    )
}

export default MovieDetail
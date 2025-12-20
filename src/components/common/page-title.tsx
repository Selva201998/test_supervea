import Container from "./container";

const PageTitle = ({ title }: { title: string }) => {
    return (
        <Container animation="fadeUp" delay={0.3}>
            <h1 className="text-center font-semibold text-2xl md:text-4xl lg:text-5xl">{title}</h1>
        </Container>
    );
};

export default PageTitle;

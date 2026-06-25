interface LoadingProps {
    message?: string;
}

const Loading = ({
    message = "Cargando..."
}: LoadingProps) => {

    return (

        <div
            className="d-flex flex-column justify-content-center align-items-center py-5"
        >

            <div
                className="spinner-border text-primary"
                role="status"
            />

            <p className="mt-3 text-secondary">

                {message}

            </p>

        </div>

    );

};

export default Loading;
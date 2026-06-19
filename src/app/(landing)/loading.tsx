import { Spinner } from "@/components/common/spinner";

const Loading = () => (
    <div className="flex h-screen w-screen items-center justify-center">
        <Spinner variant="circle-filled" />
    </div>
);

export default Loading;

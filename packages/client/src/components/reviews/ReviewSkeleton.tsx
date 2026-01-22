import Skeleton from 'react-loading-skeleton';

type Props = {
    key?: number;
};

const ReviewSkeleton = ({ key }: Props) => {
    return (
        <div key={key}>
            <Skeleton width={150} className="mb-2" />
            <Skeleton width={100} className="mb-2" />
            <Skeleton count={2} />
        </div>
    );
};

export default ReviewSkeleton;

type Props = {
  loading: boolean;
};

export default function Loading({ loading }: Props) {
  if (!loading) return null;

  return (
    <div className="w-full h-dvh bg-black/70 fixed left-0 top-0 flex items-center justify-center z-50">
      <div className="bg-fuviiblue rounded-lg p-7">
        <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
      </div>
    </div>
  );
}

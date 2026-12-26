type CourseCoverProps = {
  src: string;
  alt: string;
  loading?: "eager" | "lazy";
  className?: string;
};

export default function CourseCover({ src, alt, loading = "lazy", className = "" }: CourseCoverProps) {
  return (
    <div className={`course-cover-frame ${className}`.trim()}>
      <img src={src} alt={alt} loading={loading} />
      <span className="course-cover-logo" aria-hidden="true">
        <img src="/brand/study-like-a-pro-ribbon.png" alt="" />
      </span>
    </div>
  );
}

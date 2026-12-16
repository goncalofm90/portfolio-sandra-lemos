import { getSectionId } from "../helpers/sectionNavigation";
import type { SplitSectionProps } from "../data/types";

export const SplitSection = ({
  title,
  index,
  image,
  children,
  designIndex,
  total,
}: SplitSectionProps) => {
  const sectionId = getSectionId(title, index);

  return (
    <section
      id={sectionId}
      className="lg:snap-start lg:snap-always w-full lg:min-h-[calc(100vh-5rem)] border-t border-gray-100 px-4 py-6 sm:px-12 sm:py-8 lg:px-16 lg:pt-24 lg:pb-8 lg:snap-section"
    >
      <div className="flex w-full flex-col gap-2 items-center justify-center lg:min-h-[calc(100vh-13rem)] lg:flex-row lg:gap-2">
        {/* Image */}
        <div className="flex w-full items-center justify-center rounded-2xl lg:w-5/12 lg:self-center">
          <img
            src={image}
            alt={title}
            className="block h-auto max-h-[72vh] w-full object-contain"
          />
        </div>
        {/* Text */}
        <div className="flex w-full max-w-2xl flex-col justify-center space-y-4 text-base font-lufga-400 text-black sm:text-lg lg:w-1/2 lg:space-y-1 lg:text-base 2xl:text-lg">
          {designIndex && (
            <p className="text-start text-lufga-salmon font-lufga-400">
              {designIndex}/{total}
            </p>
          )}
          <h1 className="text-5xl font-lufga-500 sm:text-6xl lg:text-4xl 2xl:text-5xl">{title}</h1>
          {children}
        </div>
      </div>
    </section>
  );
};

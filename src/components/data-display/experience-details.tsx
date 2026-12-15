import Typography from '@/components/general/typography';
import ImageWrapper from '@/components/data-display/image-wrapper';
import Card from '@/components/layout/card';
import { ExperienceDetails as ExperienceDetailsProps } from '@/lib/types';

const formatYear = (date: Date) => date.getFullYear().toString();

const ExperienceDetails = ({
  company,
  logo,
  darkModeLogo,
  logoAlt,
  position,
  currentlyWorkHere,
  startDate,
  endDate,
  summary,
}: ExperienceDetailsProps) => {
  const start = formatYear(startDate);
  const end = currentlyWorkHere ? 'Present' : endDate ? formatYear(endDate) : null;
  const period = end && end !== start ? `${start} - ${end}` : start;

  return (
    <Card className="mx-auto flex w-full max-w-4xl flex-col justify-between gap-4 p-8 md:flex-row md:gap-8">
      <div className="max-md:order-1 md:w-1/4">
        {logo ? (
          <ImageWrapper
            src={logo}
            srcForDarkMode={darkModeLogo}
            alt={logoAlt ?? `${company} logo`}
            className="h-auto max-h-16 w-auto max-w-[120px]"
          />
        ) : (
          <Typography variant="subtitle" className="font-semibold text-gray-900">
            {company}
          </Typography>
        )}
      </div>
      <div className="flex flex-col gap-4 max-md:order-3 md:w-2/4">
        <div className="flex flex-col gap-1">
          <Typography variant="subtitle" className="font-semibold text-gray-900">
            {position}
          </Typography>
          {logo ? <Typography className="text-gray-700">{company}</Typography> : null}
        </div>
        <ul className="flex list-disc flex-col gap-2 md:gap-1">
          {summary?.map((sentence, index) => (
            <Typography component="li" key={index}>
              {sentence}
            </Typography>
          ))}
        </ul>
      </div>
      <div className="max-md:order-2 md:w-1/4">
        <Typography className="text-gray-700 md:text-right">{period}</Typography>
      </div>
    </Card>
  );
};

export default ExperienceDetails;

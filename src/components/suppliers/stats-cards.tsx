import { LucideProps, Users } from 'lucide-react';
import { FC, ForwardRefExoticComponent, RefAttributes } from 'react';

type StatsCardProps = {
  IconName: ForwardRefExoticComponent<
    Omit<LucideProps, 'ref'> & RefAttributes<SVGSVGElement>
  >;
  statsName: string;
  statsValue: string | number;
};

export const StatsCard: FC<StatsCardProps> = (props) => {
  const { IconName, statsName, statsValue } = props;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-100 rounded-lg">
          <IconName className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <div className="text-2xl font-bold text-gray-900">{statsValue}</div>
          <div className="text-sm text-gray-500">{statsName}</div>
        </div>
      </div>
    </div>
  );
};

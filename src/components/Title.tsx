type TitlePropType = {
  title: string;
  // Heading level: only one h1 per page, the rest should be h2
  as?: 'h1' | 'h2';
};

function Title({ title, as: Tag = 'h1' }: TitlePropType): JSX.Element {
  return <Tag className='title'>{title}</Tag>;
}

export default Title;

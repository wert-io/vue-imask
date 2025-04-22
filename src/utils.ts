export
function extractOptionsFromProps<
  Props extends Record<string, any>,
  ExcludeProps extends string
> (props: Props, exclude: readonly ExcludeProps[]): Omit<Props, ExcludeProps> {
  props = {...props};

  // keep only defined props
  (Object.keys(props) as Array<keyof Props>)
    .forEach(prop => {
      if (props[prop] === undefined || exclude.includes(prop as ExcludeProps)) delete props[prop];
    });

  return props;
}
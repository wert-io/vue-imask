export declare function extractOptionsFromProps<Props extends Record<string, any>, ExcludeProps extends string>(props: Props, exclude: readonly ExcludeProps[]): Omit<Props, ExcludeProps>;

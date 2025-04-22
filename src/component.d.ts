declare const _default: import("vue-demi").DefineComponent<import("vue-demi").ComponentPropsOptions<import("vue-demi").Data>, {}, {}, {}, {}, import("vue-demi").ComponentOptionsMixin, import("vue-demi").ComponentOptionsMixin, {}, string, Readonly<import("vue-demi").ExtractPropTypes<string[]> | import("vue-demi").ExtractPropTypes<import("vue/types/v3-component-props").ComponentObjectPropsOptions<import("vue-demi").Data>>>, {
    [x: number]: string;
} | {}> | import("vue/types/vue").ExtendedVue<import("vue").default<Record<string, any>, Record<string, any>, never, never, (event: string, ...args: any[]) => import("vue").default<Record<string, any>, Record<string, any>, never, never, any>>, {
    maskRef?: import("imask/esm/index").InputMask<import("imask/esm/index").FactoryOpts>;
}, {
    _maskValue(): any;
    _updateValue(): void;
    _onAccept(): void;
    _onComplete(): void;
    _initMask(maskOptions?: import("imask/esm/index").FactoryOpts): void;
    _destroyMask(): void;
}, {
    maskOptions: import("imask/esm/index").FactoryOpts;
}, {
    mask: string | RegExp | NumberConstructor | DateConstructor | import("imask/esm/index").Masked<any> | typeof import("imask/esm/index").Masked | import("imask/esm/index").MaskedRegExp | typeof import("imask/esm/index").MaskedRegExp | import("imask/esm/index").MaskedDate | typeof import("imask/esm/index").MaskedPattern | import("imask/esm/index").MaskedNumber | import("imask/esm/index").MaskedPattern<string> | import("imask/esm/index").MaskedEnum | import("imask/esm/index").MaskedRange | ((value: string, masked: import("imask/esm/index").Masked<any>) => boolean) | import("imask/esm/index").DynamicMaskType | typeof import("imask/esm/index").MaskedDate | typeof import("imask/esm/index").MaskedNumber | typeof import("imask/esm/index").MaskedEnum | typeof import("imask/esm/index").MaskedRange | typeof import("imask/esm/index").MaskedFunction | import("imask/esm/index").MaskedFunction<any> | import("imask/esm/index").MaskedDynamic<any> | typeof import("imask/esm/index").MaskedDynamic;
    prepare: (chars: string, masked: import("imask/esm/index").Masked<any>, flags: import("imask/esm/index").AppendFlags<import("imask/esm/index").MaskedState>) => string | [string, import("imask/esm/index").ChangeDetails];
    prepareChar: (chars: string, masked: import("imask/esm/index").Masked<any>, flags: import("imask/esm/index").AppendFlags<import("imask/esm/index").MaskedState>) => string | [string, import("imask/esm/index").ChangeDetails];
    validate: (value: string, masked: import("imask/esm/index").Masked<any>, flags: import("imask/esm/index").AppendFlags<import("imask/esm/index").MaskedState>) => boolean;
    commit: (value: string, masked: import("imask/esm/index").Masked<any>) => void;
    overwrite: any;
    eager: any;
    skipInvalid: any;
    placeholderChar: string;
    displayChar: string;
    lazy: any;
    definitions: any;
    blocks: any;
    enum: unknown[];
    maxLength: number;
    from: number;
    to: number;
    pattern: string;
    format: ((value: any, masked: import("imask/esm/index").Masked<any>) => string) | ((value: string, masked: import("imask/esm/index").Masked<any>) => string) | (((value: Date, masked: import("imask/esm/index").Masked<any>) => string) & ((value: Date, masked: import("imask/esm/index").Masked<any>) => string)) | ((value: number, masked: import("imask/esm/index").Masked<any>) => string);
    parse: ((str: string, masked: import("imask/esm/index").Masked<any>) => any) | ((str: string, masked: import("imask/esm/index").Masked<any>) => string) | (((str: string, masked: import("imask/esm/index").Masked<any>) => Date) & ((str: string, masked: import("imask/esm/index").Masked<any>) => Date)) | ((str: string, masked: import("imask/esm/index").Masked<any>) => number);
    autofix: any;
    radix: string;
    thousandsSeparator: string;
    mapToRadix: unknown[];
    scale: number;
    normalizeZeros: any;
    padFractionalZeros: any;
    min: string | number;
    max: string | number;
    dispatch: (appended: string, masked: import("imask/esm/index").MaskedDynamic<any>, flags: import("imask/esm/index").AppendFlags<import("imask/esm/index").MaskedState | import("imask/esm/index").MaskedDynamicState>, tail: string | String | import("imask/esm/index").TailDetails) => import("imask/esm/index").Masked<any>;
    value: unknown;
    unmask: unknown;
}, {}, import("vue-demi").ComponentOptionsMixin, import("vue-demi").ComponentOptionsMixin>;
export default _default;

import { type InputMask, type FactoryOpts } from 'imask';
declare const _default: import("vue/types/vue").ExtendedVue<import("vue").default<Record<string, any>, Record<string, any>, never, never, (event: string, ...args: any[]) => import("vue").default<Record<string, any>, Record<string, any>, never, never, any>>, {
    maskRef?: InputMask<FactoryOpts>;
}, {
    _maskValue(): any;
    _updateValue(): void;
    _onAccept(): void;
    _onComplete(): void;
    _initMask(maskOptions?: FactoryOpts): void;
    _destroyMask(): void;
}, {
    maskOptions: FactoryOpts;
}, {
    mask: string | RegExp | NumberConstructor | DateConstructor | import("imask").Masked<any> | typeof import("imask").Masked | import("imask").MaskedRegExp | typeof import("imask").MaskedRegExp | import("imask").MaskedDate | typeof import("imask").MaskedPattern | import("imask").MaskedNumber | import("imask").MaskedPattern<string> | import("imask").MaskedEnum | import("imask").MaskedRange | ((value: string, masked: import("imask").Masked<any>) => boolean) | import("imask").DynamicMaskType | typeof import("imask").MaskedDate | typeof import("imask").MaskedNumber | typeof import("imask").MaskedEnum | typeof import("imask").MaskedRange | typeof import("imask").MaskedFunction | import("imask").MaskedFunction<any> | import("imask").MaskedDynamic<any> | typeof import("imask").MaskedDynamic;
    prepare: (chars: string, masked: import("imask").Masked<any>, flags: import("imask").AppendFlags<import("imask").MaskedState>) => string | [string, import("imask").ChangeDetails];
    prepareChar: (chars: string, masked: import("imask").Masked<any>, flags: import("imask").AppendFlags<import("imask").MaskedState>) => string | [string, import("imask").ChangeDetails];
    validate: (value: string, masked: import("imask").Masked<any>, flags: import("imask").AppendFlags<import("imask").MaskedState>) => boolean;
    commit: (value: string, masked: import("imask").Masked<any>) => void;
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
    format: ((value: any, masked: import("imask").Masked<any>) => string) | ((value: string, masked: import("imask").Masked<any>) => string) | (((value: Date, masked: import("imask").Masked<any>) => string) & ((value: Date, masked: import("imask").Masked<any>) => string)) | ((value: number, masked: import("imask").Masked<any>) => string);
    parse: ((str: string, masked: import("imask").Masked<any>) => any) | ((str: string, masked: import("imask").Masked<any>) => string) | (((str: string, masked: import("imask").Masked<any>) => Date) & ((str: string, masked: import("imask").Masked<any>) => Date)) | ((str: string, masked: import("imask").Masked<any>) => number);
    autofix: any;
    radix: string;
    thousandsSeparator: string;
    mapToRadix: unknown[];
    scale: number;
    normalizeZeros: any;
    padFractionalZeros: any;
    min: string | number;
    max: string | number;
    dispatch: (appended: string, masked: import("imask").MaskedDynamic<any>, flags: import("imask").AppendFlags<import("imask").MaskedState | import("imask").MaskedDynamicState>, tail: string | String | import("imask").TailDetails) => import("imask").Masked<any>;
    value: unknown;
    unmask: unknown;
}, {}, import("vue-demi").ComponentOptionsMixin, import("vue-demi").ComponentOptionsMixin>;
export default _default;

import { type InputMask, type FactoryOpts } from 'imask';
import { type PropType } from 'vue-demi';
export type MaskProps = FactoryOpts & {
    modelValue: string;
    value: string;
    unmasked: string;
    typed: any;
};
declare const _default: import("vue-demi").DefineComponent<{
    mask: PropType<string | RegExp | NumberConstructor | DateConstructor | import("imask").Masked<any> | typeof import("imask").Masked | import("imask").MaskedRegExp | typeof import("imask").MaskedRegExp | import("imask").MaskedDate | typeof import("imask").MaskedPattern | import("imask").MaskedNumber | import("imask").MaskedPattern<string> | import("imask").MaskedEnum | import("imask").MaskedRange | ((value: string, masked: import("imask").Masked<any>) => boolean) | import("imask").DynamicMaskType | typeof import("imask").MaskedDate | typeof import("imask").MaskedNumber | typeof import("imask").MaskedEnum | typeof import("imask").MaskedRange | typeof import("imask").MaskedFunction | import("imask").MaskedFunction<any> | import("imask").MaskedDynamic<any> | typeof import("imask").MaskedDynamic>;
    prepare: PropType<(chars: string, masked: import("imask").Masked<any>, flags: import("imask").AppendFlags<import("imask").MaskedState>) => string | [string, import("imask").ChangeDetails]>;
    prepareChar: PropType<(chars: string, masked: import("imask").Masked<any>, flags: import("imask").AppendFlags<import("imask").MaskedState>) => string | [string, import("imask").ChangeDetails]>;
    validate: PropType<(value: string, masked: import("imask").Masked<any>, flags: import("imask").AppendFlags<import("imask").MaskedState>) => boolean>;
    commit: PropType<(value: string, masked: import("imask").Masked<any>) => void>;
    overwrite: {
        type: BooleanConstructor;
        required: boolean;
        default: any;
    };
    eager: {
        required: boolean;
        default: any;
        validator: (value: unknown) => boolean;
    };
    skipInvalid: {
        type: BooleanConstructor;
        required: boolean;
        default: any;
    };
    placeholderChar: StringConstructor;
    displayChar: StringConstructor;
    lazy: {
        type: BooleanConstructor;
        required: boolean;
        default: any;
    };
    definitions: ObjectConstructor;
    blocks: ObjectConstructor;
    enum: ArrayConstructor;
    maxLength: NumberConstructor;
    from: NumberConstructor;
    to: NumberConstructor;
    pattern: StringConstructor;
    format: PropType<((value: any, masked: import("imask").Masked<any>) => string) | ((value: string, masked: import("imask").Masked<any>) => string) | (((value: Date, masked: import("imask").Masked<any>) => string) & ((value: Date, masked: import("imask").Masked<any>) => string)) | ((value: number, masked: import("imask").Masked<any>) => string)>;
    parse: PropType<((str: string, masked: import("imask").Masked<any>) => any) | ((str: string, masked: import("imask").Masked<any>) => string) | (((str: string, masked: import("imask").Masked<any>) => Date) & ((str: string, masked: import("imask").Masked<any>) => Date)) | ((str: string, masked: import("imask").Masked<any>) => number)>;
    autofix: {
        required: boolean;
        default: any;
        validator: (value: unknown) => boolean;
    };
    radix: StringConstructor;
    thousandsSeparator: StringConstructor;
    mapToRadix: ArrayConstructor;
    scale: NumberConstructor;
    normalizeZeros: {
        type: BooleanConstructor;
        required: boolean;
        default: any;
    };
    padFractionalZeros: {
        type: BooleanConstructor;
        required: boolean;
        default: any;
    };
    min: (NumberConstructor | DateConstructor)[];
    max: (NumberConstructor | DateConstructor)[];
    dispatch: PropType<(appended: string, masked: import("imask").MaskedDynamic<any>, flags: import("imask").AppendFlags<import("imask").MaskedState | import("imask").MaskedDynamicState>, tail: string | String | import("imask").TailDetails) => import("imask").Masked<any>>;
    modelValue: StringConstructor;
    value: StringConstructor;
    unmasked: StringConstructor;
    typed: PropType<any>;
}, {}, {
    maskRef?: InputMask<FactoryOpts>;
}, {
    maskOptions(): FactoryOpts;
}, {}, import("vue-demi").ComponentOptionsMixin, import("vue-demi").ComponentOptionsMixin, ("complete" | "accept" | "complete:typed" | "accept:typed" | "complete:unmasked" | "accept:unmasked" | "update:modelValue" | "update:value" | "update:unmasked" | "update:typed" | "accept:value" | "complete:value")[], string, Readonly<import("vue-demi").ExtractPropTypes<{
    mask: PropType<string | RegExp | NumberConstructor | DateConstructor | import("imask").Masked<any> | typeof import("imask").Masked | import("imask").MaskedRegExp | typeof import("imask").MaskedRegExp | import("imask").MaskedDate | typeof import("imask").MaskedPattern | import("imask").MaskedNumber | import("imask").MaskedPattern<string> | import("imask").MaskedEnum | import("imask").MaskedRange | ((value: string, masked: import("imask").Masked<any>) => boolean) | import("imask").DynamicMaskType | typeof import("imask").MaskedDate | typeof import("imask").MaskedNumber | typeof import("imask").MaskedEnum | typeof import("imask").MaskedRange | typeof import("imask").MaskedFunction | import("imask").MaskedFunction<any> | import("imask").MaskedDynamic<any> | typeof import("imask").MaskedDynamic>;
    prepare: PropType<(chars: string, masked: import("imask").Masked<any>, flags: import("imask").AppendFlags<import("imask").MaskedState>) => string | [string, import("imask").ChangeDetails]>;
    prepareChar: PropType<(chars: string, masked: import("imask").Masked<any>, flags: import("imask").AppendFlags<import("imask").MaskedState>) => string | [string, import("imask").ChangeDetails]>;
    validate: PropType<(value: string, masked: import("imask").Masked<any>, flags: import("imask").AppendFlags<import("imask").MaskedState>) => boolean>;
    commit: PropType<(value: string, masked: import("imask").Masked<any>) => void>;
    overwrite: {
        type: BooleanConstructor;
        required: boolean;
        default: any;
    };
    eager: {
        required: boolean;
        default: any;
        validator: (value: unknown) => boolean;
    };
    skipInvalid: {
        type: BooleanConstructor;
        required: boolean;
        default: any;
    };
    placeholderChar: StringConstructor;
    displayChar: StringConstructor;
    lazy: {
        type: BooleanConstructor;
        required: boolean;
        default: any;
    };
    definitions: ObjectConstructor;
    blocks: ObjectConstructor;
    enum: ArrayConstructor;
    maxLength: NumberConstructor;
    from: NumberConstructor;
    to: NumberConstructor;
    pattern: StringConstructor;
    format: PropType<((value: any, masked: import("imask").Masked<any>) => string) | ((value: string, masked: import("imask").Masked<any>) => string) | (((value: Date, masked: import("imask").Masked<any>) => string) & ((value: Date, masked: import("imask").Masked<any>) => string)) | ((value: number, masked: import("imask").Masked<any>) => string)>;
    parse: PropType<((str: string, masked: import("imask").Masked<any>) => any) | ((str: string, masked: import("imask").Masked<any>) => string) | (((str: string, masked: import("imask").Masked<any>) => Date) & ((str: string, masked: import("imask").Masked<any>) => Date)) | ((str: string, masked: import("imask").Masked<any>) => number)>;
    autofix: {
        required: boolean;
        default: any;
        validator: (value: unknown) => boolean;
    };
    radix: StringConstructor;
    thousandsSeparator: StringConstructor;
    mapToRadix: ArrayConstructor;
    scale: NumberConstructor;
    normalizeZeros: {
        type: BooleanConstructor;
        required: boolean;
        default: any;
    };
    padFractionalZeros: {
        type: BooleanConstructor;
        required: boolean;
        default: any;
    };
    min: (NumberConstructor | DateConstructor)[];
    max: (NumberConstructor | DateConstructor)[];
    dispatch: PropType<(appended: string, masked: import("imask").MaskedDynamic<any>, flags: import("imask").AppendFlags<import("imask").MaskedState | import("imask").MaskedDynamicState>, tail: string | String | import("imask").TailDetails) => import("imask").Masked<any>>;
    modelValue: StringConstructor;
    value: StringConstructor;
    unmasked: StringConstructor;
    typed: PropType<any>;
}>>, {
    eager: any;
    lazy: boolean;
    overwrite: boolean;
    skipInvalid: boolean;
    autofix: any;
    normalizeZeros: boolean;
    padFractionalZeros: boolean;
}>;
export default _default;

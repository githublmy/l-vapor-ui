/**
 * vapor-ui 表单选择类组件的公共逻辑
 *
 * checkbox / checkbox-group、radio / radio-group 两组「单项 + 组」共享的
 * 取值与通信约定集中在这里，避免四个组件各写一份。
 *
 * 关键约定：
 *   - 组（group）通过 provide 暴露选中判断、开关回调与组级禁用，
 *     单项通过 inject 找到所属组；找不到组时单项退化为独立的受控组件。
 *   - 选中态一律由绑定值推导，不在任何一层另存状态：
 *     组持有值数组 / 单值，单项只读。外部改绑定值（含程序化改数组）
 *     立即反映到界面，不存在「内部态与外部绑定值」两套来源打架。
 *   - 通道名用字符串而不是 Symbol：uni_modules 插件与宿主工程是两个模块
 *     实例，同一个 .ts 会被各自解析一份，Symbol 身份不通用。
 *   - 组在 setup 阶段 provide，早于任一子组件 setup，因此单项的登记顺序
 *     就是模板书写顺序，多选组据此把输出数组排成模板顺序。
 */

/** 多选组（vapor-checkbox-group）向下提供的通道名 */
export const VAPOR_CHECKBOX_GROUP_KEY = 'vaporCheckboxGroup'

/** 单选组（vapor-radio-group）向下提供的通道名 */
export const VAPOR_RADIO_GROUP_KEY = 'vaporRadioGroup'

/** 单项与组约定的字段值类型：表单里常见的 string / number / boolean */
export type FieldValue = string | number | boolean

/** 组向单项暴露的能力 */
export type FormGroupContext = {
	/** 某个值当前是否处于选中态 */
	hasValue(value: FieldValue) : boolean
	/** 单项被点击时回调，由组计算新的绑定值并派发事件 */
	toggle(value: FieldValue) : void
	/** 组级禁用，单项据此与自身 disabled 做与运算 */
	disabled() : boolean
	/**
	 * 单项创建时登记自己的值，按登记顺序（即模板书写顺序）记序。
	 * 多选组据此把值数组排成模板顺序输出，而不是随交互顺序漂移，
	 * 与 uni-app x 内置 checkbox-group 的取值顺序一致。
	 */
	track(value: FieldValue) : void
}

/**
 * 判断某个值是否命中已选集合。
 * 按原始值比对（string / number / boolean 各按类型相等），不做字符串化，
 * 与 vapor-tree 对外输出节点原始 key 类型的约定一致。
 *
 * @param selected 已选值：多选为数组，单选为单值
 * @param target   待判断的值
 */
export function hasFieldValue(selected : FieldValue[] | FieldValue | null, target : FieldValue) : boolean {
	if (target == null) {
		return false
	}
	const list : FieldValue[] = []
	if (Array.isArray(selected)) {
		for (let i = 0; i < selected.length; i++) {
			list.push(selected[i])
		}
	} else {
		list.push(selected)
	}
	for (let i = 0; i < list.length; i++) {
		if (list[i] == target) {
			return true
		}
	}
	return false
}

/**
 * 生成组的提供上下文。
 *
 * @param key        provide 通道名，取 VAPOR_CHECKBOX_GROUP_KEY / VAPOR_RADIO_GROUP_KEY
 * @param selected   已选值的 getter：多选为数组，单选为单值
 * @param onToggle   点击单项时回调，参数为被点击字段的值；写回绑定值与派发事件由组组件完成
 * @param isDisabled 组级禁用的 getter
 */
export function useFormGroup(key: string, selected: () => FieldValue[] | FieldValue | null, onToggle: (value: FieldValue) => void, isDisabled: () => boolean) : { context: FormGroupContext, orderedValues: () => FieldValue[] } {
	/**
	 * 单项登记顺序：值保留原始类型，判等用 ==，与 hasFieldValue 同一套规则。
	 * 组组件在 setup 阶段 provide，早于任一子组件 setup，
	 * 因此这里的登记顺序就是模板书写顺序。
	 */
	const orderValues : FieldValue[] = []

	/** 登记顺序的副本，组组件据此把输出数组排成模板顺序 */
	function orderedValues() : FieldValue[] {
		return orderValues.slice()
	}

	const context : FormGroupContext = {
		hasValue(value: FieldValue) : boolean {
			return hasFieldValue(selected(), value)
		},
		toggle(value: FieldValue) : void {
			onToggle(value)
		},
		disabled() : boolean {
			return isDisabled()
		},
		track(value: FieldValue) : void {
			let hit = false
			for (let i = 0; i < orderValues.length; i++) {
				if (orderValues[i] == value) {
					hit = true
					break
				}
			}
			if (!hit) {
				orderValues.push(value)
			}
		}
	}

	provide(key, context)
	return { context, orderedValues }
}
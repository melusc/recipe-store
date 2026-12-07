/*!
	Copyright 2025 Luca Schnellmann <oss@lusc.ch>

	This file is part of recipe-store.

	This program is free software: you can redistribute it
	and/or modify it under the terms of the GNU General Public
	License as published by the Free Software Foundation,
	either version 3 of the License, or (at your option)
	any later version.

	This program is distributed in the hope that it will be
	useful, but WITHOUT ANY WARRANTY; without even the implied
	warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR
	PURPOSE. See the GNU General Public License for more details.

	You should have received a copy of the GNU General Public
	License along with this program. If not, see <https://www.gnu.org/licenses/>.
*/
import {boolean, literal, number, object, string} from 'zod';
import type z from 'zod';

/* @__PURE__ */
const regularNumberQuantity = object({
	type: literal('regular'),
	value: number(),
}).readonly();

/* @__PURE__ */
const fractionNumberQuantity = object({
	type: literal('fraction'),
	value: object({
		whole: number().int(),
		num: number().int(),
		den: number().int(),
		err: number(),
	}),
}).readonly();

/* @__PURE__ */
const singleNumber = regularNumberQuantity.or(fractionNumberQuantity);

type SingleNumber = z.infer<typeof singleNumber>;

/* @__PURE__ */
const numberQuantity = object({
	type: literal('number'),
	value: singleNumber,
}).readonly();

/* @__PURE__ */
const rangeQuantity = object({
	type: literal('range'),
	value: object({
		start: singleNumber,
		end: singleNumber,
	}).readonly(),
}).readonly();

/* @__PURE__ */
const textQuantity = object({
	type: literal('text'),
	value: string(),
}).readonly();

/* @__PURE__ */
export const quantitySchema = object({
	unit: string().nullable(),
	value: textQuantity.or(numberQuantity).or(rangeQuantity),
	scalable: boolean(),
}).readonly();

export type Quantity = z.infer<typeof quantitySchema>;

function stringifyNumber(number: SingleNumber) {
	if (number.type === 'regular') {
		return number.value.toString(10);
	}

	const {whole, num, den} = number.value;

	return whole ? `${whole} ${num}/${den}` : `${num}/${den}`;
}

function stringifyQuantityValue(value: Quantity['value']) {
	switch (value.type) {
		case 'text': {
			return value.value;
		}

		case 'number': {
			return stringifyNumber(value.value);
		}

		case 'range': {
			return `${stringifyNumber(value.value.start)}-${stringifyNumber(value.value.end)}`;
		}
	}
}

export function stringifyQuantity(quantity: Quantity): string {
	const stringified = stringifyQuantityValue(quantity.value);

	const unit = quantity.unit ? ` ${quantity.unit}` : '';
	return `${stringified}${unit}`;
}

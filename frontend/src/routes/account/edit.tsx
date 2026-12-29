/*!
	Copyright 2026 Luca Schnellmann <oss@lusc.ch>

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

import {AccountEditForm} from '../../components/account-edit-form.js';
import {CenteredMain} from '../../components/centered-main.js';
import {createRoute} from '../_utilities.js';

export const renderAccountEdit = createRoute(
	(
		{requestUser: user, csrfToken},
		showSuccess: boolean,
		errors?: string[],
	) => ({
		title: 'Account',
		body: (
			<CenteredMain>
				<section>
					<h1>Account</h1>

					<AccountEditForm
						requestUser={user!}
						user={user!}
						csrfToken={csrfToken}
						adminForm={false}
						showSuccess={showSuccess}
						errors={errors}
					/>

					<script
						src="/static/progressive-enhancement/password-form.js"
						type="module"
					></script>

					<a href="/account/delete" class="btn btn-danger w-100 mt-3">
						Delete Account
					</a>
				</section>
			</CenteredMain>
		),
	}),
);

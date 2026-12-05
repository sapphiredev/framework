import { PermissionFlagsBits } from 'discord.js';
import { CorePrecondition as ClientPermissionsPrecondition } from '../../src/preconditions/ClientPermissions';
import { CorePrecondition as UserPermissionsPrecondition } from '../../src/preconditions/UserPermissions';

describe('DM fallback permissions', () => {
	const userPrecondition = new UserPermissionsPrecondition({ name: 'UserPermissions', path: '', root: process.cwd(), store: null as never });
	const clientPrecondition = new ClientPermissionsPrecondition({ name: 'ClientPermissions', path: '', root: process.cwd(), store: null as never });

	test('GIVEN the DM fallback set THEN it does not contain Administrator', () => {
		expect(userPrecondition['dmChannelPermissions'].has(PermissionFlagsBits.Administrator)).toBe(false);
		expect(clientPrecondition['dmChannelPermissions'].has(PermissionFlagsBits.Administrator)).toBe(false);
	});

	test('GIVEN a guild-only requirement in DMs THEN missing() reports it', () => {
		expect(userPrecondition['dmChannelPermissions'].missing(PermissionFlagsBits.BanMembers)).toContain('BanMembers');
		expect(userPrecondition['dmChannelPermissions'].missing(PermissionFlagsBits.KickMembers)).toContain('KickMembers');
		expect(clientPrecondition['dmChannelPermissions'].missing(PermissionFlagsBits.BanMembers)).toContain('BanMembers');
	});

	test('GIVEN a DM-safe requirement in DMs THEN missing() is empty', () => {
		expect(userPrecondition['dmChannelPermissions'].missing(PermissionFlagsBits.SendMessages)).toEqual([]);
		expect(clientPrecondition['dmChannelPermissions'].missing(PermissionFlagsBits.ViewChannel)).toEqual([]);
	});
});

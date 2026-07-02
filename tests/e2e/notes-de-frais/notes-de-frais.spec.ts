import { test, expect } from '@playwright/test';
import { NotesDeFraisPage } from '../../pages/notes-de-frais.page';

test.describe('Agent: Notes de frais', () => {

  test('should show all notes de frais sub-menu items @smoke', async ({ page }) => {
    const notes = new NotesDeFraisPage(page);
    await notes.openSidebar();

    await expect(notes.categoriesLink).toBeVisible();
    await expect(notes.projectsLink).toBeVisible();
    await expect(notes.paymentMethodsLink).toBeVisible();
    await expect(notes.vehiclesLink).toBeVisible();
    await expect(notes.costCategoriesLink).toBeVisible();
  });

  test('should navigate to Catégories de dépenses @smoke', async ({ page }) => {
    const notes = new NotesDeFraisPage(page);
    await notes.goToCategories();

    await expect(page).not.toHaveURL('/');
  });

  test('should navigate to Véhicules', async ({ page }) => {
    const notes = new NotesDeFraisPage(page);
    await notes.goToVehicles();

    await expect(page).not.toHaveURL('/');
  });

});
